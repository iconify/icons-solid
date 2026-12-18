import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/onfzao37n.css';
import '../../css/c/ckkygsbht.css';
import '../../css/f/fq9dafb4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="onfzao37n"/><path class="ckkygsbht"/><path class="fq9dafb4v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:stroke-width"} {...others} />);
}

export default Component;
