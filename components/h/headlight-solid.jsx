import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jnc2c7wyt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jnc2c7wyt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:headlight-solid"} {...others} />);
}

export default Component;
