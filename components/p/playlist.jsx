import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/zekl1iooq.css';
import '../../css/w/wu0nugd1f.css';
import '../../css/f/f5n5yu60k.css';
import '../../css/q/qsuo43buo.css';
import '../../css/n/nq-7kbb2q.css';
import '../../css/i/ipkyjzhmi.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGiRzh3cio" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zekl1iooq"/></mask><mask id="SVG1fjtLcFd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="wu0nugd1f"/></mask></defs><g mask="url(#SVG1fjtLcFd)"><g mask="url(#SVGiRzh3cio)"><path class="f5n5yu60k"/></g></g><g mask="url(#SVG1fjtLcFd)"><path class="qsuo43buo"/></g><path class="nq-7kbb2q"/><path class="ipkyjzhmi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:playlist"} {...others} />);
}

export default Component;
