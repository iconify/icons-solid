import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xa8sywbuw.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s50368wof.css';
import '../../css/e/eu3vnkefm.css';
import '../../css/g/gc-svhbcq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary xa8sywbuw"/><g class="dt0cm9dhy primary"><path class="s50368wof"/><path class="eu3vnkefm"/><path class="gc-svhbcq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:align-horizontal-justify-start-duo"} {...others} />);
}

export default Component;
