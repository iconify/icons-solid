import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ajmb4acha.css';
import '../../css/k/kes5xqbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ajmb4acha"/><path class="kes5xqbrn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layer-two-duo-solid"} {...others} />);
}

export default Component;
