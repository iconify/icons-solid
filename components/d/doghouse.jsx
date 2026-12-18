import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ubfrjfz-f.css';
import '../../css/y/yw0i5abcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ubfrjfz-f"/><path class="yw0i5abcf"/><line x1="10" x2="14" y1="9.75" y2="9.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:doghouse"} {...others} />);
}

export default Component;
