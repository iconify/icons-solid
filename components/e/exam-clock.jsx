import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhqmnbc9b.css';
import '../../css/z/z9ym2obho.css';
import '../../css/u/uksx14bhq.css';
import '../../css/p/plkvp939a.css';
import '../../css/q/qlwg0ojds.css';
import '../../css/v/vvc-0gm3n.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uhqmnbc9b"/><line x1="7.75" x2="11" y1="7.25" y2="7.25"/><circle class="z9ym2obho"/><circle class="uksx14bhq"/><path class="plkvp939a"/><circle class="qlwg0ojds"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:exam-clock"} {...others} />);
}

export default Component;
