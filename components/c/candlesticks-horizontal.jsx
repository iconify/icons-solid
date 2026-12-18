import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sm02mbbjf.css';
import '../../css/j/jjv4z3bwi.css';
import '../../css/y/y_dvsp5wh.css';
import '../../css/u/uhdu5s1xy.css';
import '../../css/y/y8dfksbwr.css';
import '../../css/d/dd84rh87m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sm02mbbjf"/><path class="jjv4z3bwi"/><path class="y_dvsp5wh"/><path class="uhdu5s1xy"/><path class="y8dfksbwr"/><path class="dd84rh87m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:candlesticks-horizontal"} {...others} />);
}

export default Component;
