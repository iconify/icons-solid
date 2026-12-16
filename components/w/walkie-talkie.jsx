import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e4ntadbfk.css';
import '../../css/y/ytlwfhzow.css';
import '../../css/q/qf2nt_brv.css';
import '../../css/i/iko1ngboe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="e4ntadbfk wm-shadow"/><path class="wm-shadow ytlwfhzow"/><path class="qf2nt_brv"/><path class="iko1ngboe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:walkie-talkie"} {...others} />);
}

export default Component;
