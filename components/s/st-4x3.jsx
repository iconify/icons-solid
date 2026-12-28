import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gb47v90gv.css';
import '../../css/f/fn4gezbzz.css';
import '../../css/g/ghzoiwbke.css';
import '../../css/h/hul4vv21f.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="gb47v90gv"/><path class="fn4gezbzz"/><path class="ghzoiwbke"/><path class="hul4vv21f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:st-4x3"} {...others} />);
}

export default Component;
