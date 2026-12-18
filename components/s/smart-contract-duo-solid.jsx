import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gwyv3oqmb.css';
import '../../css/r/rmv-h4bpg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gwyv3oqmb"/><path clip-rule="evenodd" class="rmv-h4bpg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:smart-contract-duo-solid"} {...others} />);
}

export default Component;
