import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eimgb1brm.css';
import '../../css/z/zvow3jbvq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eimgb1brm"/><path class="zvow3jbvq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:key-left-duo-solid"} {...others} />);
}

export default Component;
