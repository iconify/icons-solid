import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b5yxq4bwk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b5yxq4bwk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:vector-circle"} {...others} />);
}

export default Component;
