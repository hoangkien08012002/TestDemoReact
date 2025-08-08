// có 2 cách để định nghĩa component
// 1. function component
// 2. class component


import React from 'react';
class MyComponent extends React.Component {

    render() {
        return (
            <div>
                <h1>My first Component</h1>
                <p>This is a simple component.</p>
            </div>
        );
    }
}
export default MyComponent;