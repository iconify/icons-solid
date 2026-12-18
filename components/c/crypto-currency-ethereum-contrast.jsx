import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/a/a72ax3b1p.css';
import '../../css/v/vu0qvbbbp.css';
import '../../css/p/pd6e0tbfj.css';
import '../../css/j/jd1kfnb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="a72ax3b1p"/><path class="vu0qvbbbp"/></g><path class="pd6e0tbfj"/><path class="jd1kfnb7r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-ethereum-contrast"} {...others} />);
}

export default Component;
