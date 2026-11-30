import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j8u59ubth.css';
import '../../css/b/bz0wfhbwa.css';
import '../../css/e/e68h271iz.css';
import '../../css/q/qsmc68b-w.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGVo50qeXX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j8u59ubth"/></mask><g mask="url(#SVGVo50qeXX)"><path class="bz0wfhbwa"/></g><path class="e68h271iz"/><path class="qsmc68b-w"/><path class="ogac021hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticky-note-plus-filled"} {...others} />);
}

export default Component;
