import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/prm8brchc.css';
import '../../css/c/c9lgsdbxt.css';
import '../../css/q/q8l9wdb8w.css';
import '../../css/v/v4b-6_bex.css';
import '../../css/q/q308mebsd.css';
import '../../css/a/akumbrb7p.css';
import '../../css/s/s_lt116qf.css';
import '../../css/o/og5l9bbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUqqr4bWy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="prm8brchc"/><path class="c9lgsdbxt"/></mask><g mask="url(#SVGUqqr4bWy)"><path class="q8l9wdb8w"/><path class="v4b-6_bex"/></g><path class="q308mebsd"/><path class="akumbrb7p"/><path class="s_lt116qf"/><path class="og5l9bbij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:train-filled"} {...others} />);
}

export default Component;
