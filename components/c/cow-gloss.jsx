import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k_7sk6aaz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k_7sk6aaz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cow-gloss"} {...others} />);
}

export default Component;
