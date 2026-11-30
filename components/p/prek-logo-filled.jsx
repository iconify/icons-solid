import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dhhr_f2gu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dhhr_f2gu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:prek-logo-filled"} {...others} />);
}

export default Component;
