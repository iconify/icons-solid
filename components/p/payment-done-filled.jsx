import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gczym9egt.css';
import '../../css/k/kfjoj9bfo.css';
import '../../css/q/qvrecdcqy.css';
import '../../css/y/yfp938qeq.css';
import '../../css/a/a6qpeflvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGqXn9udIl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gczym9egt"/><path class="kfjoj9bfo"/></mask><g mask="url(#SVGqXn9udIl)"><path class="qvrecdcqy"/></g><path class="yfp938qeq"/><path class="a6qpeflvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:payment-done-filled"} {...others} />);
}

export default Component;
