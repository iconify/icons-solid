import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a6cicfbvj.css';
import '../../css/c/c8-_isb6y.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="a6cicfbvj"/><path class="c8-_isb6y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:upbrr"} {...others} />);
}

export default Component;
