import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yijo6hlap.css';
import '../../css/e/elhrsdzvf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="yijo6hlap"/><path class="elhrsdzvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:podium"} {...others} />);
}

export default Component;
