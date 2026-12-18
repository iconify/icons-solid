import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/ty62rdbml.css';
import '../../css/s/svu2-7bpk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ty62rdbml"/><path clip-rule="evenodd" class="svu2-7bpk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-rain-duo-solid"} {...others} />);
}

export default Component;
