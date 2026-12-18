import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dh6t4qb2w.css';
import '../../css/t/t5msbbc_t.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="dh6t4qb2w"/><path class="t5msbbc_t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-sun-duo-solid"} {...others} />);
}

export default Component;
