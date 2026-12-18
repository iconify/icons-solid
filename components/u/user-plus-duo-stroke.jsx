import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n4noo8bcv.css';
import '../../css/w/wa64k_bga.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n4noo8bcv"/><path class="wa64k_bga"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-plus-duo-stroke"} {...others} />);
}

export default Component;
