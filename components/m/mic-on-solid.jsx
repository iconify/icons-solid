import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sii53yb0v.css';
import '../../css/g/gj983qbjb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sii53yb0v"/><path class="gj983qbjb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:mic-on-solid"} {...others} />);
}

export default Component;
