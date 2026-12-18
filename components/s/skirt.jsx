import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mr_fznbgt.css';
import '../../css/p/pzls95klc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mr_fznbgt"/><path class="pzls95klc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:skirt"} {...others} />);
}

export default Component;
