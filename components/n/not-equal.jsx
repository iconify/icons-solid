import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qlfa6gtiu.css';
import '../../css/z/zhjf1emmr.css';
import '../../css/u/uqxl9pksx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qlfa6gtiu"/><path class="zhjf1emmr"/><path class="uqxl9pksx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:not-equal"} {...others} />);
}

export default Component;
