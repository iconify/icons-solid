import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yitct_buo.css';
import '../../css/g/gw4wumb4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><circle class="yitct_buo"/><rect class="gw4wumb4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:toggle-left"} {...others} />);
}

export default Component;
