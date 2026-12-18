import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pg3p77znv.css';
import '../../css/r/r2x_kgbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pg3p77znv"/><path class="r2x_kgbzr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-duo-solid"} {...others} />);
}

export default Component;
