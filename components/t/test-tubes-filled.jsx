import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/q5luh79ly.css';
import '../../css/q/qc4sv-bch.css';
import '../../css/f/f37cjf15f.css';
import '../../css/i/iljvx6brg.css';
import '../../css/w/wzvuqzbvm.css';
import '../../css/x/xkj791b4i.css';
import '../../css/q/qd6xkri5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGFxLweeXe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="q5luh79ly"/><path class="qc4sv-bch"/></mask><g mask="url(#SVGFxLweeXe)"><path class="f37cjf15f"/></g><path class="iljvx6brg"/><path class="wzvuqzbvm"/><path class="xkj791b4i"/><path class="qd6xkri5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:test-tubes-filled"} {...others} />);
}

export default Component;
