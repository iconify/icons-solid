import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qi2aptbuq.css';
import '../../css/j/j5f6rcb1f.css';
import '../../css/j/jc24m-90g.css';
import '../../css/m/m6gxq8byz.css';
import '../../css/i/icnt8zbdv.css';
import '../../css/b/b4ur2pb2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG9wG3nd7a" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qi2aptbuq"/></mask><g mask="url(#SVG9wG3nd7a)"><path class="j5f6rcb1f"/><path class="jc24m-90g"/><path class="m6gxq8byz"/><path class="icnt8zbdv"/></g><path class="b4ur2pb2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lamp-desk-filled"} {...others} />);
}

export default Component;
