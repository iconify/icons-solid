import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gv-nx694s.css';
import '../../css/h/h2u76xsow.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="gv-nx694s"/><path class="h2u76xsow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:moon"} {...others} />);
}

export default Component;
