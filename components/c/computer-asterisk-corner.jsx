import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ktsst2bph.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ktsst2bph"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:computer-asterisk-corner"} {...others} />);
}

export default Component;
