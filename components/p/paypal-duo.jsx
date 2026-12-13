import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wr-9hsi8u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y-6ule63t.css';
import '../../css/a/aki8wbbny.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary wr-9hsi8u"/><g class="dt0cm9dhy primary"><path class="y-6ule63t"/><path class="aki8wbbny"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:paypal-duo"} {...others} />);
}

export default Component;
