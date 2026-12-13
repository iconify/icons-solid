import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bx5z86b6r.css';
import '../../css/y/ykzzwh-ac.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bx5z86b6r secondary"/><path class="primary ykzzwh-ac"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:gemini-duo"} {...others} />);
}

export default Component;
