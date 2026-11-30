import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/kd0r006ku.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/f/fd8zutbvh.css';
import '../../css/h/h-41twbib.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGl2mRndyi" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="kd0r006ku"/></mask></defs><path class="k9uuk5biv"/><path class="fd8zutbvh"/><g mask="url(#SVGl2mRndyi)"><path class="h-41twbib"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:file-archive"} {...others} />);
}

export default Component;
