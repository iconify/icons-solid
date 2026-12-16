import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/h5fk49zjz.css';
import '../../css/t/tvqcudb2o.css';
import '../../css/a/ak91wgxkq.css';
import '../../css/z/zno0-96-n.css';
import '../../css/b/bts_jdrzd.css';
import '../../css/w/wlmp7wj6a.css';
import '../../css/y/ydb4ilb9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="h5fk49zjz wm-shadow"/><path class="tvqcudb2o wm-shadow"/><path class="ak91wgxkq"/><path class="zno0-96-n"/><path class="bts_jdrzd"/><path class="wlmp7wj6a"/><path class="ydb4ilb9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bee"} {...others} />);
}

export default Component;
