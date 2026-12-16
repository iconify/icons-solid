import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sggzfb1qo.css';

const viewBox = {"width":209,"height":209};
const content = `<path class="sggzfb1qo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:blockstream-dark"} {...others} />);
}

export default Component;
