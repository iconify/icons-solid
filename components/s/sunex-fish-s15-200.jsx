import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/doylmfbyg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="doylmfbyg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:sunex-fish-s15-200"} {...others} />);
}

export default Component;
