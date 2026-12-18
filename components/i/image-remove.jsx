import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v0kngxu5a.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/e/ecpe1bcwc.css';
import '../../css/g/gg6p47cov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v0kngxu5a"/><path class="i2z-kkbdz"/><path class="ecpe1bcwc"/><path class="gg6p47cov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:image-remove"} {...others} />);
}

export default Component;
