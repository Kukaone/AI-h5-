import axios from 'axios'

// 创建axios实例
const service = axios.create({
    baseURL: import.meta.env.VITE_BASE_API || 'http://127.0.0.1:3300/api/travel', // 基础URL，可通过环境变量配置
    timeout: 100000, // 请求超时时间
    headers: {
        'Content-Type': 'application/json'
    }
})

// 请求拦截器
service.interceptors.request.use(
    config => {
        // 在请求发送之前做一些处理
        // 例如：添加token
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    error => {
        // 请求错误处理
        console.error('Request error:', error)
        return Promise.reject(error)
    }
)

// 响应拦截器
service.interceptors.response.use(
    response => {
        // 对响应数据做处理
        const res = response.data
        // 这里可以根据后端返回的状态码进行统一处理
        return res
    },
    error => {
        // 响应错误处理
        console.error('Response error:', error)
        // 例如：处理401未授权，404找不到等
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    // 清除token并跳转到登录页
                    localStorage.removeItem('token')
                    window.location.reload()
                    break
                case 404:
                    console.error('请求地址不存在')
                    break
                case 500:
                    console.error('服务器错误')
                    break
                default:
                    console.error(error.response.data.message || '请求失败')
            }
        } else {
            console.error('网络错误，请检查网络连接')
        }
        return Promise.reject(error)
    }
)

// 封装统一的请求方法
export function get(url, params) {
    return service({
        method: 'get',
        url,
        params
    })
}

export function post(url, data) {
    return service({
        method: 'post',
        url,
        data
    })
}

export function put(url, data) {
    return service({
        method: 'put',
        url,
        data
    })
}

export function deleteRequest(url, data) {
    return service({
        method: 'delete',
        url,
        data
    })
}

//处理流式接口
export async function fetchStream(url, data, onChunk, onComplete, onError) {
    //创建一个请求控制器,用于取消请求（如需要中断流式响应时使用）
    const controller = new AbortController()

    try {
        const response = await fetch(`http://127.0.0.1:3300/api/travel/${url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
            // 关联控制器信号，允许通过controller.abort()取消请求
            signal: controller.signal

        })

        // 获取响应体的可读流读取器
        const render =  response.body.getReader()
        // 将二进制数据解码为字符串
        const decoder = new TextDecoder()

        while(true){
            const {done, value} = await render.read()

            if(done){
                break
            }
            const chunk = decoder.decode(value,{stream:true});
            const lines = chunk.split('\n').filter(line => line.trim());

            for(const line of lines){
                // data : {"type":"chunk","content":"你好"}
                try{
                    if(line.startsWith('data :')){
                        const josnStr = JSON.parse(line.substring(6));
                        console.log(josnStr);
                        if(josnStr.type === 'chunk'){
                            onChunk(josnStr.content)
                        }else if(josnStr.type === 'complete'){
                            onComplete(josnStr.data)
                        }else if(josnStr.error){
                            onError(josnStr.error)
                        }
                    }
                }catch(error){
                    onError('流式数据解析异常')
                }
            }
        };

        return controller.abort()


    } catch(error) {
        onError(error.message)
    }

}


// 默认导出所有方法，保持兼容性
const request = {
    get,
    post,
    put,
    delete: deleteRequest
}

export default request