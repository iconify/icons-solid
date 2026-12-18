import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i0si3zi6z.css';
import '../../css/c/ci35j_dvm.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="i0si3zi6z"/><path clip-rule="evenodd" class="ci35j_dvm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:server-solid"} {...others} />);
}

export default Component;
