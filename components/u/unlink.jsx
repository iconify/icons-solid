import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd9jm-zad.css';
import '../../css/e/ekvk13qsi.css';
import '../../css/i/i-pwckbhs.css';
import '../../css/v/vkxt1uaxb.css';
import '../../css/j/j00zqdb0g.css';
import '../../css/m/mv9ychb2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vd9jm-zad"/><path class="ekvk13qsi"/><path class="i-pwckbhs"/><path class="vkxt1uaxb"/><path class="j00zqdb0g"/><path class="mv9ychb2o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:unlink"} {...others} />);
}

export default Component;
