import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bt1fb2b-p.css';
import '../../css/b/bjnau_7ip.css';
import '../../css/l/ls5jzjbsw.css';
import '../../css/z/zjyowacfw.css';
import '../../css/x/xhowx-bcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="bt1fb2b-p"/><rect class="bjnau_7ip"/><rect class="ls5jzjbsw"/><rect class="zjyowacfw"/><path class="xhowx-bcx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:app-lock"} {...others} />);
}

export default Component;
