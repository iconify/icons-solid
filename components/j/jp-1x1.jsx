import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/i/i-74m_bdz.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><circle class="i-74m_bdz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jp-1x1"} {...others} />);
}

export default Component;
