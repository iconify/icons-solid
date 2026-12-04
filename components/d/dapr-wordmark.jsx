import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vgqh9qb9o.css';
import '../../css/z/zie2xgb9x.css';
import '../../css/i/i5i7qukic.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="vgqh9qb9o"/><path class="zie2xgb9x"/><path class="i5i7qukic"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:dapr-wordmark"} {...others} />);
}

export default Component;
