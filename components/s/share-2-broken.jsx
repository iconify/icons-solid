import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hgueu7d7h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hgueu7d7h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:share-2-broken"} {...others} />);
}

export default Component;
