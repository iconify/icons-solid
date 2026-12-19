import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uuqu98d7d.css';
import '../../css/m/md5f9ebdv.css';
import '../../css/h/hvnhxsopl.css';
import '../../css/r/rptta-i2x.css';
import '../../css/a/a72gx39ss.css';
import '../../css/z/z_-hyzphw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uuqu98d7d"/><path class="md5f9ebdv"/><path class="hvnhxsopl"/><path class="rptta-i2x"/><path class="a72gx39ss"/><path class="z_-hyzphw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:share-twotone"} {...others} />);
}

export default Component;
