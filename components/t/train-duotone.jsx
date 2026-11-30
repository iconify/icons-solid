import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v4b-6_bex.css';
import '../../css/a/a9nj5hbth.css';
import '../../css/j/j3ato-bxi.css';
import '../../css/q/q308mebsd.css';
import '../../css/a/akumbrb7p.css';
import '../../css/s/s_lt116qf.css';
import '../../css/o/og5l9bbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v4b-6_bex"/><path class="v4b-6_bex"/><path class="a9nj5hbth"/><path class="j3ato-bxi"/><path class="q308mebsd"/><path class="akumbrb7p"/><path class="s_lt116qf"/><path class="og5l9bbij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:train-duotone"} {...others} />);
}

export default Component;
