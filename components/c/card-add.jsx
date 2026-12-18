import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqzyvrevk.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/t/td-xqb78b.css';
import '../../css/c/cvhveab0v.css';
import '../../css/x/x68czebur.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tqzyvrevk"/><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="td-xqb78b"/><path class="cvhveab0v"/><path class="x68czebur"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-add"} {...others} />);
}

export default Component;
