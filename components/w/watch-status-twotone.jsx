import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/axfbzpbyb.css';
import '../../css/e/errg03b7p.css';
import '../../css/d/dityuqjsr.css';
import '../../css/v/vmc8hmbvw.css';
import '../../css/h/h5ry4ubol.css';
import '../../css/s/s40d1phpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="axfbzpbyb"/><path class="errg03b7p"/><path class="dityuqjsr"/><path class="vmc8hmbvw"/><path class="h5ry4ubol"/><path class="s40d1phpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-status-twotone"} {...others} />);
}

export default Component;
