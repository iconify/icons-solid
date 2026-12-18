import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xh9d8p9xa.css';
import '../../css/k/kiazfcdau.css';
import '../../css/a/acj3kwbci.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xh9d8p9xa"/><path class="kiazfcdau"/><path class="acj3kwbci"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-left-solid"} {...others} />);
}

export default Component;
