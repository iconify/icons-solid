import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/komq-zect.css';
import '../../css/e/eyg4n-bdv.css';
import '../../css/g/gnbuuwbua.css';
import '../../css/f/fy6zvh53h.css';
import '../../css/c/c-mhwcb_t.css';
import '../../css/d/dq1kyjuju.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGcoiULbEw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="komq-zect"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eyg4n-bdv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gnbuuwbua"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fy6zvh53h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c-mhwcb_t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dq1kyjuju"/></g></mask><rect mask="url(#SVGcoiULbEw)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bird-filled"} {...others} />);
}

export default Component;
