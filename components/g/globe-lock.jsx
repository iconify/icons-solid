import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hfb32sjwu.css';
import '../../css/p/p47pcjbtr.css';
import '../../css/y/y85ibrydb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hfb32sjwu"/><path class="p47pcjbtr"/><path class="y85ibrydb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:globe-lock"} {...others} />);
}

export default Component;
