import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iz_o_7pmd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iz_o_7pmd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hammer-ai"} {...others} />);
}

export default Component;
