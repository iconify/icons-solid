import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gm9k9zoix.css';
import '../../css/j/j5qsbe0jr.css';
import '../../css/z/zgbc1nbby.css';
import '../../css/o/o1l-_9nga.css';
import '../../css/m/mlxk6xbbx.css';
import '../../css/t/tdeg1hb6a.css';
import '../../css/y/y0sh2wbgf.css';
import '../../css/s/submnhfhj.css';
import '../../css/l/l83134shc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gm9k9zoix"/><rect class="j5qsbe0jr"/><rect class="zgbc1nbby"/><rect class="o1l-_9nga"/><rect class="mlxk6xbbx"/><rect class="tdeg1hb6a"/><rect class="y0sh2wbgf"/><rect class="submnhfhj"/><rect class="l83134shc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:view-grid-small"} {...others} />);
}

export default Component;
