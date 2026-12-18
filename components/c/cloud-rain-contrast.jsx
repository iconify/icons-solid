import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn-ak-b4t.css';
import '../../css/n/nldrosbfq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xn-ak-b4t"/><path class="nldrosbfq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-rain-contrast"} {...others} />);
}

export default Component;
