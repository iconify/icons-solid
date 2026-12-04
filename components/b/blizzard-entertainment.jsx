import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xbu29gb4k.css';
import '../../css/k/k3_vrzbvt.css';

const viewBox = {"width":1000,"height":520.683};
const content = `<path class="xbu29gb4k"/><path class="k3_vrzbvt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:blizzard-entertainment"} {...others} />);
}

export default Component;
