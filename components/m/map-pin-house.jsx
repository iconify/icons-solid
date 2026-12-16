import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wwmhdzbfm.css';
import '../../css/h/hymxucbmq.css';
import '../../css/l/ly-dm6biq.css';
import '../../css/e/esysfub5y.css';
import '../../css/h/h_9fhvbjg.css';
import '../../css/u/u3hs0kohd.css';
import '../../css/f/fcqvh0i3o.css';
import '../../css/v/v83k764dp.css';
import '../../css/k/kb80g6bda.css';
import '../../css/v/v9az8ib4v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow wwmhdzbfm"/><path class="hymxucbmq wm-k"/><path class="ly-dm6biq wm-k"/><path class="esysfub5y wm-k"/><path class="h_9fhvbjg wm-k"/><path class="u3hs0kohd wm-k"/><path class="fcqvh0i3o wm-shine"/><path class="v83k764dp wm-k"/><path class="kb80g6bda wm-k"/><path class="v9az8ib4v wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:map-pin-house"} {...others} />);
}

export default Component;
